export const contactDetails = {
  phone: { href: 'tel:88005555070', label: '8 800 555-50-70' },
  office: { href: 'tel:88126400709', label: '8 812 640-07-09' },
  email: { href: 'mailto:ork@prosto-r.ru', label: 'ork@prosto-r.ru' },
  telegram: 'https://telegram.me/agency_prostor',
  max: 'https://max.ru/',
  whatsapp: 'https://wa.me/79118270369',
};

// A separate brief document is not available; the card offers the existing mail channel.
export const defaultBrief = {
  heading: 'Расскажите о задаче',
  secondLine: 'в письме',
  description: 'Опишите продукт, цель проекта, сайт, текущую ситуацию и желаемый срок. Приложите материалы, которые помогут разобраться в задаче.',
  cta: { label: 'Написать о проекте', href: contactDetails.email.href },
};
