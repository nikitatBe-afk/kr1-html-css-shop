import { Alert, Button, LinearProgress } from '@mui/material'

export default function RequestState({ request }) {
  if (request.loading) return <LinearProgress aria-label="Загрузка товаров" />
  return (
    <Alert severity="error">
      Не удалось загрузить данные. <Button onClick={request.retry}>Попробовать снова</Button>
    </Alert>
  )
}
