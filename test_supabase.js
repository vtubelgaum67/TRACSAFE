import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://asoyyccrjhlfmizinqod.supabase.co'
const supabaseKey = 'sb_publishable_0Cf1hvBm_hhIqHtvlQE2Pw_FKqb9I6u'
const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
    console.log("Testing connection...");

    // Probe id variants for OfficerData
    const { error: idError } = await supabase.from('OfficerData').select('id').limit(1);
    console.log("OfficerData 'id':", idError ? "Not found" : "Found");

    const { error: IDError } = await supabase.from('OfficerData').select('ID').limit(1);
    console.log("OfficerData 'ID':", IDError ? "Not found" : "Found");

    const { error: officerIdError } = await supabase.from('OfficerData').select('officer_id').limit(1);
    console.log("OfficerData 'officer_id':", officerIdError ? "Not found" : "Found");
}

testConnection();
