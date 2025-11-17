<template>
	<div class="max-w-4xl mx-auto mt-10 px-4">
		<div class="flex gap-4 items-center max-w-md mx-auto">
			<BaseInput v-model="inputValue" placeholder="Digite o CEP..." />
			<BaseButton text="Buscar" @click="handleClick" />
		</div>

		<div v-if="loading" class="text-gray-500 mt-4 text-center">Buscando informações...</div>
		<div v-if="error" class="text-coca-red mt-4 text-center font-semibold">Erro: {{ error }}</div>

		<div class="max-w-md mx-auto">
			<DetalhesCep :cep="showDetails ? inputValue : null" :cep-data="cepData" />
		</div>

		<ListaCeps
			:historico="historico"
			@selecionar="selecionarCep"
			@remover="removerCep"
		/>
	</div>
</template>

<script setup lang="ts">
import BaseInput from '../components/BaseInput.vue'
import BaseButton from '../components/BaseButton.vue'
import DetalhesCep from '../components/DetalhesCep.vue'
import ListaCeps from '../components/ListaCeps.vue'
import { ref, watch } from 'vue'
import { useCep } from '../composables/useCep'
import type { CepData } from '../types/cep'

const inputValue = ref('')
const showDetails = ref(false)
const historico = ref<CepData[]>([])
const { cepData, fetchCep, loading, error } = useCep()

// Observa quando cepData é atualizado e adiciona ao histórico
watch(cepData, (newData) => {
  if (newData) {
    // Verifica se o CEP já existe no histórico
    const existe = historico.value.some(item => item.cep === newData.cep)
    if (!existe) {
      historico.value.unshift(newData)
    }
  }
})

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

function selecionarCep(cep: string) {
  inputValue.value = cep
  fetchCep(cep)
  showDetails.value = true
}

function removerCep(index: number) {
  historico.value.splice(index, 1)
}
</script>

<style scoped>
</style>
