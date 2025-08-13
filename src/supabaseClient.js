import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://supabase.com/dashboard/project/haeaovnxlnbciyqqcplk/settings/api-keys'; // Substitua pela sua URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhhZWFvdm54bG5iY2l5cXFjcGxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUwNDMwNDcsImV4cCI6MjA3MDYxOTA0N30.naOmvOYueAD0gSxp0_PBPQLz_5x6ULiNCU_6FSYwEdk'; // Substitua pela sua chave

export const supabase = createClient(supabaseUrl, supabaseKey);