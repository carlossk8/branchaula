<template>
  <div class="min-h-screen bg-gradient-to-br from-yellow-200 to-yellow-400 flex flex-col items-center py-12">
    <h1 class="text-4xl font-bold text-yellow-900 mb-8 drop-shadow">Cursos Disponíveis</h1>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
      <div class="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
        <h2 class="text-2xl font-semibold text-blue-600 mb-2">Inglês para Iniciantes</h2>
        <p class="text-gray-700 text-center">Aprenda o básico do inglês com aulas dinâmicas e interativas.</p>
        <button class="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">Saiba Mais</button>
      </div>
      <div class="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
        <h2 class="text-2xl font-semibold text-green-600 mb-2">Espanhol Intensivo</h2>
        <p class="text-gray-700 text-center">Curso rápido para quem quer aprender espanhol em pouco tempo.</p>
        <button class="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">Saiba Mais</button>
      </div>
      <div class="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center">
        <h2 class="text-2xl font-semibold text-purple-600 mb-2">Francês Conversação</h2>
        <p class="text-gray-700 text-center">Foque na fala e na escuta para se comunicar melhor em francês.</p>
        <button class="mt-4 px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition">Saiba Mais</button>
      </div>
    </div>
  </div>
</template>
