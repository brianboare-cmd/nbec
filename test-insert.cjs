const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  'https://vjqlwhmujkozpercfcgv.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcWx3aG11amtvenBlcmNmY2d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA3NzgzMDQsImV4cCI6MjEwNjM1NDMwNH0._LKdoN2x7Q8zzEGgrw3VSKvqoNI7Ly8ndIysWj9VUyw'
);

// Mimic what contentApi.createProject does
const project = {
  title: 'Test Project 2',
  description: 'Test description 2',
  imageUrl: 'https://example.com/image2.jpg',
  category: 'Test',
  year: '2024',
  client: 'Test Client',
  location: 'Test Location',
  duration: '6 months',
  details: 'Test details',
  gallery: []
};

async function test() {
  const { data, error } = await supabase
    .from('projects')
    .insert([{
      ...project,
      image_url: project.imageUrl,
      gallery: project.gallery,
    }])
    .select()
    .single();

  if (error) {
    console.log('Insert error:', error.message, error.code, error.details, error.hint);
  } else {
    console.log('Insert successful:', data);
  }
}

test();