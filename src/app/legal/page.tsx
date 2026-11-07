import { Scale, Building, Globe, Server } from "lucide-react";
import Link from "next/link";

import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://ia-foi.fr";

export const metadata: Metadata = {
  title: "Mentions Légales",
  description:
    "Mentions légales du site IA & Foi : éditeur, hébergeur, propriété intellectuelle et informations légales conformément à la loi du 21 juin 2004.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: `${BASE_URL}/legal`,
  },
};

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6">
            <Scale className="w-8 h-8 text-amber-500 dark:text-amber-400" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Mentions Légales
          </h1>
          <p className="text-muted-foreground">
            Conformément à la loi n° 2004-575 du 21 juin 2004
          </p>
        </header>

        <div className="space-y-8 text-card-foreground">
          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
              <Building className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Éditeur du site
            </h2>
            <p className="text-muted-foreground">
              Ce site est édité dans le cadre d&apos;un projet de recherche indépendant.
            </p>
            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">Projet :</strong> Étude sur l&apos;IA dans les pratiques religieuses chrétiennes</li>
              <li><strong className="text-foreground">Nature :</strong> Recherche indépendante non commerciale</li>
              <li><strong className="text-foreground">Responsable du traitement :</strong> Romain Girardi, agissant en son nom propre, sans rattachement institutionnel</li>
              <li><strong className="text-foreground">Contact :</strong> contact@ia-foi.fr</li>
            </ul>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
              <Server className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              Hébergement
            </h2>
            <ul className="space-y-2 text-muted-foreground">
              <li><strong className="text-foreground">Hébergeur :</strong> Hetzner Online GmbH (serveur situé à Helsinki, Finlande)</li>
              <li><strong className="text-foreground">Adresse :</strong> Industriestr. 25, 91710 Gunzenhausen, Allemagne</li>
              <li><strong className="text-foreground">Téléphone :</strong> +49 9831 505-0</li>
              <li><strong className="text-foreground">Site web :</strong> https://www.hetzner.com</li>
              <li><strong className="text-foreground">Exploitation du serveur :</strong> PRAGMA, entreprise individuelle de Romain Girardi, responsable du traitement (Monaco, RCI 26P10994), contact@pragma.mc</li>
            </ul>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400" />
              Propriété intellectuelle
            </h2>
            <p className="text-muted-foreground">
              L&apos;ensemble de ce site relève de la législation française et internationale
              sur le droit d&apos;auteur et la propriété intellectuelle. Tous les droits de
              reproduction sont réservés, y compris pour les documents téléchargeables
              et les représentations iconographiques et photographiques.
            </p>
            <p className="mt-4 text-muted-foreground">
              Le code source de l&apos;application est disponible sous licence MIT.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Données personnelles
            </h2>
            <p className="text-muted-foreground">
              Pour toute information concernant la collecte et le traitement de vos
              données personnelles, veuillez consulter notre{" "}
              <Link href="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                Politique de Confidentialité
              </Link>.
            </p>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Cookies
            </h2>
            <p className="text-muted-foreground">
              Ce site n&apos;utilise aucun cookie de traçage publicitaire. Seuls des cookies
              techniques essentiels au fonctionnement du site sont utilisés :
            </p>
            <ul className="mt-3 space-y-2 text-muted-foreground list-disc list-inside ml-4">
              <li>Préférences de langue</li>
              <li>Cookie de soumission (empêche les participations multiples)</li>
              <li>Session anonyme</li>
            </ul>
          </section>

          <section className="glass-card rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Limitation de responsabilité
            </h2>
            <p className="text-muted-foreground">
              Les informations contenues sur ce site sont aussi précises que possible.
              Toutefois, l&apos;éditeur ne peut garantir l&apos;exactitude, la complétude et
              l&apos;actualité des informations diffusées. L&apos;utilisateur reconnaît utiliser
              ces informations sous sa responsabilité exclusive.
            </p>
          </section>
        </div>

        <footer className="mt-12 text-center space-x-6">
          <Link
            href="/privacy"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Politique de confidentialité
          </Link>
          <Link
            href="/"
            className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
          >
            Retour au sondage
          </Link>
        </footer>
      </div>
    </div>
  );
}
