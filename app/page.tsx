import { getZones } from '@/lib/api';

export default async function HomePage() {
  let zones: Awaited<ReturnType<typeof getZones>> = [];
  let error: string | null = null;

  try {
    zones = await getZones();
  } catch (e) {
    error = e instanceof Error ? e.message : 'Erreur inconnue';
  }

  return (
    <main className="page">
      <span className="eyebrow">Pressing Saint Pio</span>
      <h1>Le pressing se digitalise, sans perdre son excellence.</h1>
      <p className="lead">
        Site vitrine — commande en ligne et suivi de linge, connecté en temps réel
        au backend NestJS déployé sur Railway.
      </p>

      <nav>
        <a href="/gerant">Interface gérant →</a>
        <a href="/zone">Interface zone →</a>
        <a href="/livreur">Interface livreur →</a>
      </nav>

      <div className="card">
        <strong>Connexion à l&apos;API</strong>
        <p style={{ marginTop: 10 }}>
          {error ? (
            <span className="status-error">Échec : {error}</span>
          ) : (
            <span className="status-ok">
              Connecté — {zones.length} zone{zones.length !== 1 ? 's' : ''} enregistrée
              {zones.length !== 1 ? 's' : ''}.
            </span>
          )}
        </p>
        {zones.length > 0 && (
          <ul style={{ marginTop: 12, paddingLeft: 18 }}>
            {zones.map((z) => (
              <li key={z.id}>{z.nom}</li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
