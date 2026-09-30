const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Use service role key to send NOTIFY
const supabase = createClient(
  'https://vjqlwhmujkozpercfcgv.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcWx3aG11amtvenBlcmNmY2d2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc5MDc3ODMwNCwiZXhwIjoyMTA2MzU0MzA0fQ.W9kKOx9Vqyt5hM-OiJOGDXcrGgk2qM6vQdY4XZgIrK0'
);

async function test() {
  // Try to refresh schema cache
  const { data, error } = await supabase.rpc('exec_sql', { 
    sql: "NOTIFY pgrst, 'reload schema';" 
  });
  
  if (error) {
    console.log('NOTIFY error:', error.message);
  } else {
    console.log('NOTIFY sent:', data);
  }
  
  // Wait a bit and try insert again
  setTimeout(async () => {
    const project = {
      title: 'Test Project 3',
      description: 'Test description 3',
      imageUrl: 'https://example.com/image3.jpg',
      category: 'Test',
      year: '2024',
      client: 'Test Client',
      location: 'Test Location',
      duration: '6 months',
      details: 'Test details',
      gallery: []
    };
    
    const { data: insData, error: insError } = await supabase
      .from('projects')
      .insert([{
        ...project,
        image_url: project.imageUrl,
        gallery: project.gallery,
      }])
      .select()
      .single();
      
    if (insError) {
      console.log('Insert error after NOTIFY:', insError.message, insError.code);
    } else {
      console.log('Insert successful after NOTIFY:', insData);
    }
  }, 2000);
}

test();