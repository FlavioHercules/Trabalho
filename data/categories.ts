import {
  Blocks,
  Cable,
  Hammer,
  PaintBucket,
  Pipette,
  Ruler,
  Shovel,
  Wrench,
} from 'lucide-react'

export const categories = [
  { name: 'Cimentos e argamassas', description: 'Bases e soluções para cada etapa da obra.', icon: Blocks },
  { name: 'Areia e brita', description: 'Agregados para estruturas e acabamentos.', icon: Shovel },
  { name: 'Materiais hidráulicos', description: 'Tubos, conexões e itens para instalações.', icon: Pipette },
  { name: 'Materiais elétricos', description: 'Componentes para instalações elétricas.', icon: Cable },
  { name: 'Ferramentas', description: 'Equipamentos para profissionais e obras.', icon: Hammer },
  { name: 'Tintas e acessórios', description: 'Proteção, cor e acabamentos para ambientes.', icon: PaintBucket },
  { name: 'Pisos e revestimentos', description: 'Opções para renovar interiores e exteriores.', icon: Ruler },
  { name: 'Materiais para acabamento', description: 'Detalhes finais para entregar seu projeto.', icon: Wrench },
]
