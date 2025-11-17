<template>
  <div v-if="historico.length > 0" class="p-4 border border-coca-red rounded shadow mt-6 bg-coca-white">
    <h2 class="text-lg font-bold mb-4 text-coca-red">Histórico de Pesquisas</h2>
    <ul class="space-y-2">
      <li
        v-for="(item, index) in historico"
        :key="index"
        class="p-3 bg-coca-gray-light rounded hover:bg-coca-gray-medium cursor-pointer transition"
        @click="$emit('selecionar', item.cep)"
      >
        <div class="flex justify-between items-center">
          <div>
            <p class="font-semibold text-coca-red">{{ item.cep }}</p>
            <p class="text-sm text-gray-600">
              {{ item.logradouro }} - {{ item.bairro }}, {{ item.localidade }}/{{ item.uf }}
            </p>
          </div>
          <button
            @click.stop="$emit('remover', index)"
            class="text-coca-red hover:text-coca-red-dark text-sm font-semibold"
          >
            Remover
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import type { CepData } from '../types/cep'

defineProps<{
  historico: CepData[]
}>()

defineEmits<{
  selecionar: [cep: string]
  remover: [index: number]
}>()
</script>

<style scoped>
</style>
