import { ref } from 'vue';
import type { CepData } from '../types/cep';

export function useCep() {
  const cepData = ref<CepData | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchCep(cep: string) {
    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      if (!response.ok) {
        throw new Error('Erro ao buscar o CEP');
      }
      const data: CepData = await response.json();
      cepData.value = data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro desconhecido';
    } finally {
      loading.value = false;
    }
  }

  return { cepData, loading, error, fetchCep };
}
