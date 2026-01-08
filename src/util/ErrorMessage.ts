export function ErrorMessage(error: any): string {
  if (!error?.response?.data) {
    return 'Erro inesperado ao comunicar com o servidor';
  }

  const data = error.response.data;

  if (typeof data === 'string') {
    return data;
  }

  if (typeof data.data === 'string') {
    return data.data;
  }

  if (Array.isArray(data.errors) && data.errors.length > 0) {
    return data.errors[0];
  }

  if (typeof data.message === 'string') {
    return data.message;
  }

  if (typeof data.detail === 'string') {
    return data.detail;
  }

  return 'Erro ao processar a requisição';
}
