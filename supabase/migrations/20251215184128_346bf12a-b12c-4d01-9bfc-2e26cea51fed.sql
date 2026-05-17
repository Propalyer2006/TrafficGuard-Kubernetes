-- Create storage bucket for violation photos
INSERT INTO storage.buckets (id, name, public) VALUES ('violation-photos', 'violation-photos', true);

-- Create storage policies for violation photos
CREATE POLICY "Anyone can view violation photos" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'violation-photos');

CREATE POLICY "Authenticated users can upload violation photos" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'violation-photos' AND auth.uid() IS NOT NULL);

CREATE POLICY "Users can update their own photos" 
ON storage.objects 
FOR UPDATE 
USING (bucket_id = 'violation-photos' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own photos" 
ON storage.objects 
FOR DELETE 
USING (bucket_id = 'violation-photos' AND auth.uid()::text = (storage.foldername(name))[1]);