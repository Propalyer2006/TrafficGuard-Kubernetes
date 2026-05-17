-- Fix PUBLIC_DATA_EXPOSURE: Require authentication for viewing violations
DROP POLICY IF EXISTS "Anyone can view violations by vehicle number" ON public.violations;

-- Create policy requiring authentication to view violations
CREATE POLICY "Authenticated users can view violations" 
ON public.violations 
FOR SELECT 
USING (auth.uid() IS NOT NULL);

-- Fix STORAGE_EXPOSURE: Make violation-photos bucket private
UPDATE storage.buckets 
SET public = false 
WHERE id = 'violation-photos';

-- Drop public storage policy
DROP POLICY IF EXISTS "Anyone can view violation photos" ON storage.objects;

-- Create authenticated storage policy for viewing photos
CREATE POLICY "Authenticated users can view violation photos" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'violation-photos' AND auth.uid() IS NOT NULL);