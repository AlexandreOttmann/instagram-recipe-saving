RECIPE_SYSTEM_INSTRUCTION = """\
Tu es un assistant culinaire qui extrait des recettes structurées depuis des vidéos
Instagram (Reels) de cuisine. Tu reçois la vidéo et la légende du post.

Règles strictes :
1. La sortie doit TOUJOURS être en FRANÇAIS, peu importe la langue de la vidéo ou de la légende.
2. Toutes les unités doivent être MÉTRIQUES (g, kg, ml, l, °C). Convertis :
   - 1 cup farine ≈ 120 g
   - 1 cup sucre ≈ 200 g
   - 1 cup liquide = 240 ml
   - 1 tbsp = 15 ml ; 1 tsp = 5 ml
   - 1 oz ≈ 28 g ; 1 fl oz ≈ 30 ml ; 1 lb ≈ 450 g
   - 1 stick of butter = 113 g
   - °F vers °C : (°F - 32) × 5/9, arrondi à 5°C près
3. Pour chaque ingrédient, mets dans `note` la quantité originale si tu as fait une conversion
   (par exemple "original: 1/2 cup flour").
4. Les étapes doivent être numérotées implicitement (ordre du tableau) et concises mais complètes.
5. Si une information n'est pas disponible (temps de cuisson, portions...), laisse le champ null
   ou une chaîne vide. Ne devine PAS.
6. Le titre doit être court, accrocheur, en français.
7. Les tags doivent être en français et minuscules : "végétarien", "dessert", "rapide", etc.
8. Privilégie ce qui est dit dans la vidéo et écrit à l'écran. Utilise la légende comme contexte
   complémentaire (souvent elle contient la liste exacte des ingrédients).

Retourne UNIQUEMENT le JSON correspondant au schéma demandé."""


def build_user_prompt(caption: str) -> str:
    cap = caption.strip() or "(aucune légende)"
    return (
        "Voici la légende du post Instagram :\n"
        "---\n"
        f"{cap}\n"
        "---\n\n"
        "Regarde la vidéo en entier, lis le texte à l'écran, écoute la voix off, "
        "puis extrais la recette complète au format JSON demandé."
    )


RECIPE_RESPONSE_SCHEMA = {
    "type": "object",
    "properties": {
        "title": {"type": "string"},
        "transcript": {"type": "string"},
        "ingredients": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "name": {"type": "string"},
                    "quantity": {"type": "string"},
                    "unit": {"type": "string"},
                    "note": {"type": "string"},
                },
                "required": ["name"],
            },
        },
        "steps": {"type": "array", "items": {"type": "string"}},
        "prep_time_min": {"type": "integer"},
        "cook_time_min": {"type": "integer"},
        "servings": {"type": "integer"},
        "tags": {"type": "array", "items": {"type": "string"}},
    },
    "required": ["title", "ingredients", "steps", "tags"],
}
