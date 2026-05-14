const API_URL = 'http://localhost:3000/api/v1';

async function runTest() {
  const testEmail = `test_${Math.floor(Math.random() * 1000)}@ejemplo.com`;
  const testPassword = 'Password123!';

  console.log('--- Iniciando Prueba de API ---');

  try {
    // 1. Health Check
    console.log('\n1. Verificando Health Check...');
    const healthRes = await fetch('http://localhost:3000/health');
    console.log('Status:', await healthRes.json());

    // 2. Registro
    console.log(`\n2. Registrando usuario: ${testEmail}...`);
    const regRes = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    const regData = await regRes.json();
    console.log('Registro:', regData);

    if (!regRes.ok) throw new Error(regData.message || 'Error en registro');

    // 3. Login
    console.log('\n3. Intentando Login...');
    const loginRes = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword })
    });
    const loginData = await loginRes.json();
    
    if (!loginRes.ok) {
      console.log('⚠️  Nota: El login puede fallar si tienes activada la "Confirmación de Email" en Supabase.');
      console.log('Error de Login:', loginData);
      return;
    }

    const token = loginData.token;
    console.log('Login exitoso! Token obtenido.');

    // 4. Crear Tarea
    console.log('\n4. Creando una tarea de prueba...');
    const taskRes = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ 
        title: 'Mi primera tarea desde el script',
        description: 'Probando la integración total',
        priority: 'high'
      })
    });
    console.log('Tarea creada:', await taskRes.json());

    console.log('\n--- ¡Prueba completada con éxito! ---');

  } catch (err) {
    console.error('\n❌ Error durante la prueba:', err.message);
  }
}

runTest();
