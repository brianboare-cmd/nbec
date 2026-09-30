const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  'https://vjqlwhmujkozpercfcgv.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqcWx3aG11amtvenBlcmNmY2d2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA3NzgzMDQsImV4cCI6MjEwNjM1NDMwNH0._LKdoN2x7Q8zzEGgrw3VSKvqoNI7Ly8ndIysWj9VUyw'
);

// Just try to select from projects - this will show the actual columns returned
supabase.from('projects').select('*').limit(1).then(({ data, error }) => {
  if (error) console.log('Error:', error.message);
  else {
    console.log('Projects data:', data);
    if (data && data.length > 0) {
      console.log('Columns:', Object.keys(data[0]));
    }
  }
});