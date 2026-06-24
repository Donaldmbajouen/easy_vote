import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { voterBrowseUrl, voterCompetitionUrl } from '@/lib/contest-service';

/** Redirige /concours et /concours/:slug vers l'app votant (liste canonique). */
export function RedirectToVoteApp() {
  const { slug } = useParams<{ slug?: string }>();

  useEffect(() => {
    const target = slug ? voterCompetitionUrl(slug) : voterBrowseUrl();
    window.location.replace(target);
  }, [slug]);

  return (
    <p className="p-8 text-center text-sm text-muted-foreground">Redirection vers l&apos;espace de vote…</p>
  );
}
