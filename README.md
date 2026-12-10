# Equinedog — redesign starter

Starter strony Equinedog w Next.js + TypeScript + Tailwind CSS, przygotowany do statycznego eksportu.

## Uruchomienie lokalne
Wymagany Node.js 20.9+.

```bash
npm install
npm run dev
```
Otwórz http://localhost:3000

## Build statyczny
```bash
npm run build
```
Pliki publikacyjne pojawią się w katalogu `out/`.

## GitHub Pages
1. Utwórz repozytorium na GitHub i wypchnij kod.
2. Jeśli używasz repozytorium projektu `username/nazwa-repo`, ustaw `basePath: "/nazwa-repo"` w `next.config.ts`. W przypadku repozytorium `username.github.io` basePath pozostaje pusty.
3. Dodaj workflow GitHub Actions do budowania `npm ci && npm run build` i publikacji katalogu `out`.
4. W repozytorium: Settings → Pages → Build and deployment → GitHub Actions.

Uwaga: w tym starterze nie ma jeszcze workflow publikacyjnego, ponieważ `basePath` zależy od docelowej nazwy repozytorium. README poniżej zawiera przykładowy workflow do dostosowania.

## Zdjęcia i logo
Placeholdery są komponentami CSS. Podmień je na `<Image>`/`<img>` i pliki w `public/images`, gdy będziesz mieć właściwe materiały. Nie używaj zdjęć bez praw/licencji.

## Przed publikacją
- zweryfikuj opisy usług, kwalifikacje, wskazania i przeciwwskazania,
- uzupełnij prawdziwy e-mail, telefon, lokalizację i social media,
- przygotuj politykę prywatności i ewentualne zgody formularza,
- uzupełnij dane SEO, sitemapę i profil Google,
- zachowaj/odtwórz dotychczasowe adresy URL i przekierowania,
- podłącz formularz (mailto jest tylko demonstracyjny).

## SEO
Metadata bazowa znajduje się w `src/app/layout.tsx`. Warto rozbudować projekt o sitemap.xml, robots.txt, dane strukturalne JSON-LD i dedykowane podstrony dla najważniejszych usług. Sam kod nie gwarantuje pozycji w Google.
