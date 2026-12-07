# BeeCircle — Claude Code Starter Kit
Pakiet do skopiowania do głównego katalogu repozytorium mobilnej aplikacji. Nie nadpisuj istniejących plików bez porównania. Folder `.claude` jest ukryty. Nie jest to gotowa aplikacja ani działający Storybook.

1. Rozpakuj ZIP i skopiuj zawartość katalogu (włącznie z `.claude`) do repozytorium BeeCircle. Jeśli istnieje CLAUDE.md, połącz reguły zamiast nadpisywać.
2. W terminalu w katalogu repozytorium uruchom `claude --model sonnet`. Jeśli Claude Code już działał, uruchom nową sesję po dodaniu plików.
3. Opcjonalnie skonfiguruj Figma MCP: `claude mcp add --transport http figma https://mcp.figma.com/mcp` (tylko gdy nie istnieje); autoryzuj w `/mcp`. Sprawdź `/agents` i dostępność `/beecircle-workflow`.
4. Wklej START_PROMPT.md lub wywołaj `/beecircle-workflow`. Claude wykonuje pracę w Twoim repozytorium po udzieleniu wymaganych uprawnień.
5. Kolejna sesja: wklej RESUME_PROMPT.md. Status i backlog pozostają w repozytorium, a nie tylko w rozmowie.

Domyślnie Sonnet do implementacji i specjalistycznego review, Haiku do prostego QA. Agent Teams nie są włączone, ponieważ zużywają dodatkowe tokeny. Brak automatycznego zatwierdzania poleceń, brak hooków uruchamiających dodatkowe modele. Instrukcja projektu jest krótka, skille ładowane na żądanie, duże grafiki nie są automatycznie czytane. Nie ma gwarancji konkretnego zużycia tokenów. Uprawnienia i modele zależą od instalacji Claude Code. Read-only reviewer ma zakaz edycji w instrukcjach; nie jest to izolacja systemowa (Bash/MCP wymagają własnych uprawnień). W razie potrzeby skonfiguruj restrykcyjne permissions lokalnie.

Figma: https://www.figma.com/design/Idr7ZNVvfadihMK3plcXk5 — finalny design jest nadal opracowywany. `docs/ai/DESIGN_MAP.md` ma wyłącznie wstępne identyfikatory. Przykładowe dane, protokoły, płatności i wiadomości mają charakter demonstracyjny. Brak prawdziwej autoryzacji lub wysyłki do czasu oddzielnego etapu.
