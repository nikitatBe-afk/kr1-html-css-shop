export const topics = { product: 'Заказ товара', consultation: 'Консультация', delivery: 'Доставка' }
export const emptyDraft = {
  name: '', email: '', phone: '', date: '', topic: '', comment: '', agreement: false,
}

export function restoreDraft(saved) {
  const draft = { ...emptyDraft }
  for (const key of Object.keys(draft)) {
    if (typeof saved?.[key] === typeof draft[key]) draft[key] = saved[key]
  }
  if (!Object.hasOwn(topics, draft.topic)) draft.topic = ''
  return draft
}

export function validateOrder(draft) {
  const errors = {}
  if (draft.name.trim().length < 2) errors.name = 'Введите имя минимум из 2 символов.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = 'Проверьте адрес электронной почты.'
  if (!/^\+?[\d\s()-]+$/.test(draft.phone.trim()) || !/^\d{10,11}$/.test(draft.phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите номер из 10–11 цифр.'
  }
  if (!Object.hasOwn(topics, draft.topic)) errors.topic = 'Выберите тему заявки.'
  if (!draft.agreement) errors.agreement = 'Подтвердите согласие на обработку данных.'
  return errors
}
