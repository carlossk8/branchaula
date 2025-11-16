<template>
	<div class="flex gap-4 items-center max-w-md mx-auto mt-10">
		<BaseInput v-model="inputValue" placeholder="Digite o CEP..." />
		<BaseButton text="Buscar" @click="handleClick" />
	</div>

	<div v-if="loading" class="text-gray-500 mt-4">Buscando informações...</div>
	<div v-if="error" class="text-red-500 mt-4">Erro: {{ error }}</div>

	<DetalhesCep :cep="showDetails ? inputValue : null" :cep-data="cepData" />
</template>

<script setup lang="ts">
import BaseInput from '../components/BaseInput.vue'
import BaseButton from '../components/BaseButton.vue'
import DetalhesCep from '../components/DetalhesCep.vue'
import { ref } from 'vue'
import { useCep } from '../composables/useCep'

const inputValue = ref('')
const showDetails = ref(false)
const { cepData, fetchCep, loading, error } = useCep()

function handleClick(event: MouseEvent) {
  console.log('Botão clicado', event)
  console.log('Valor digitado:', inputValue.value)

  if (inputValue.value) {
    fetchCep(inputValue.value)
    showDetails.value = true
  } else {
    console.error('CEP não informado')
    showDetails.value = false
  }
}
</script>

<style scoped>
</style>
