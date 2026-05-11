from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Recipe
from .serializers import RecipeSerializer
from .tasks import process_reel


class RecipeViewSet(viewsets.ModelViewSet):
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer
    http_method_names = ["get", "post", "delete"]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        url = serializer.validated_data["instagram_url"]

        recipe, created = Recipe.objects.get_or_create(instagram_url=url)
        if created or recipe.status == Recipe.Status.FAILED:
            recipe.status = Recipe.Status.PENDING
            recipe.error = ""
            recipe.save(update_fields=["status", "error"])
            process_reel.delay(recipe.id)

        return Response(
            self.get_serializer(recipe).data,
            status=status.HTTP_201_CREATED if created else status.HTTP_200_OK,
        )

    @action(detail=True, methods=["post"])
    def retry(self, request, pk=None):
        recipe = self.get_object()
        recipe.status = Recipe.Status.PENDING
        recipe.error = ""
        recipe.save(update_fields=["status", "error"])
        process_reel.delay(recipe.id)
        return Response(self.get_serializer(recipe).data)
