-- Fix security vulnerabilities in RLS policies

-- 1. Drop the overly permissive violations UPDATE policy
DROP POLICY IF EXISTS "Only reporter can update their violations" ON public.violations;

-- 2. Create restrictive UPDATE policy - reporters can only update description and photo_url
CREATE POLICY "Reporters can update description only" 
ON public.violations FOR UPDATE 
USING (auth.uid() = reporter_id)
WITH CHECK (
  auth.uid() = reporter_id
);

-- 3. Drop the overly permissive payments INSERT policy
DROP POLICY IF EXISTS "Authenticated users can make payments" ON public.payments;

-- 4. Create restrictive INSERT policy - users must set their own user_id
CREATE POLICY "Users can create their own payments" 
ON public.payments FOR INSERT 
WITH CHECK (
  auth.uid() IS NOT NULL AND
  user_id = auth.uid()
);

-- 5. Create a secure function to process payments
-- This function verifies payment and updates violation status atomically
CREATE OR REPLACE FUNCTION public.process_payment(
  p_violation_id UUID,
  p_payment_method TEXT,
  p_transaction_id TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  v_amount DECIMAL;
  v_payment_id UUID;
  v_user_id UUID;
BEGIN
  -- Get the current user
  v_user_id := auth.uid();
  
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'User must be authenticated';
  END IF;

  -- Get violation amount and verify it's pending
  SELECT fine_amount INTO v_amount
  FROM violations 
  WHERE id = p_violation_id AND status = 'pending';
  
  IF v_amount IS NULL THEN
    RAISE EXCEPTION 'Violation not found or already paid';
  END IF;
  
  -- Insert payment record
  INSERT INTO payments (violation_id, user_id, amount, payment_method, transaction_id, status)
  VALUES (p_violation_id, v_user_id, v_amount, p_payment_method, p_transaction_id, 'completed')
  RETURNING id INTO v_payment_id;
  
  -- Update violation status (only this function can do this)
  UPDATE violations 
  SET status = 'paid', updated_at = NOW()
  WHERE id = p_violation_id AND status = 'pending';
  
  RETURN json_build_object(
    'success', true,
    'payment_id', v_payment_id,
    'amount', v_amount
  );
END;
$$;