/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vehicle, Lead, FinancingRequest, CompanySettings, HomeBanner } from './types';

export const VEHICLE_OPTIONS_LIST = [
  'Ar-condicionado',
  'Direção hidráulica',
  'Direção elétrica',
  'Vidros elétricos',
  'Travas elétricas',
  'ABS',
  'Airbags',
  'Central multimídia',
  'Bluetooth',
  'Câmera de ré',
  'Sensor de estacionamento',
  'Bancos de couro',
  'Teto solar',
  'Rodas de liga leve',
  'Farol de neblina',
  'Controle de estabilidade',
  'Controle de tração',
  'Piloto automático',
  'Chave presencial',
  'Start Stop',
  'Computador de bordo',
  'GPS',
  'USB',
  'Som premium',
  'Alarme',
  'Insulfilm',
  'Retrovisores elétricos',
  'Assistente de rampa',
  'ISOFIX',
  '4x4',
  'Tração integral',
  'Turbo',
  'Porta-malas elétrico',
  'Assistente de faixa',
  'Frenagem automática',
  'Paddle Shift',
  'Carregador por indução',
  'Apple CarPlay',
  'Android Auto'
];

export const BRANDS_LIST = [
  'Aston Martin',
  'Audi',
  'BMW',
  'BYD',
  'Chevrolet',
  'Chery',
  'Citroën',
  'Dodge',
  'Ferrari',
  'Fiat',
  'Ford',
  'GWM',
  'Honda',
  'Hyundai',
  'Jaguar',
  'Jeep',
  'Kia',
  'Lamborghini',
  'Land Rover',
  'Lexus',
  'Maserati',
  'Mercedes-Benz',
  'Mini',
  'Mitsubishi',
  'Nissan',
  'Peugeot',
  'Porsche',
  'Ram',
  'Renault',
  'Subaru',
  'Suzuki',
  'Tesla',
  'Toyota',
  'Troller',
  'Volkswagen',
  'Volvo'
];

export const FUEL_TYPES = [
  'Flex',
  'Gasolina',
  'Diesel',
  'Etanol',
  'Elétrico',
  'Híbrido',
  'GNV',
  'Completo'
];

export const TRANSMISSION_TYPES = [
  'Manual',
  'Automático',
  'CVT',
  'Automatizado'
];

export const CATEGORIES_LIST = [
  'Hatch',
  'Sedan',
  'SUV',
  'Picape',
  'Utilitário',
  'Esportivo',
  'Van',
  'Moto'
];

// High quality vehicle photography matching the request's layout
export const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'porsche-911-30',
    brand: 'Porsche',
    model: '911 Carrera S',
    version: '3.0 Bi-Turbo PDK S',
    year: 2023,
    modelYear: 2023,
    price: 1150000,
    engine: '3.0 Boxer 6 cil.',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Esportivo',
    mileage: 4200,
    color: 'Prata GT',
    plate: 'PRG9110',
    description: 'O Porsche 911 Carrera S é o equilíbrio perfeito entre o legado clássico e a inovação tecnológica. Equipado com um motor Boxer de 3.0 litros biturbo, entrega uma aceleração de 0 a 100 km/h em apenas 3,5 segundos com o pacote Sport Chrono.\n\nEste exemplar encontra-se em estado de zero quilômetro, com configuração exclusiva em Prata GT e interior em couro total preto. Veículo para colecionadores e entusiastas que não abrem mão de performance e elegância.\n\n- Único dono\n- Garantia de fábrica ativa até o final do ano\n- Todas as revisões realizadas na concessionária autorizada oficial Porsche.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'ABS', 'Airbags', 'Central multimídia', 'Bluetooth', 'Câmera de ré', 'Sensor de estacionamento', 'Bancos de couro', 'Teto solar', 'Rodas de liga leve', 'Farol de neblina', 'Controle de estabilidade', 'Controle de tração', 'Piloto automático', 'Chave presencial', 'Start Stop', 'Computador de bordo', 'GPS', 'USB', 'Som premium', 'Alarme', 'Retrovisores elétricos', 'Assistente de rampa', 'Paddle Shift', 'Carregador por indução', 'Apple CarPlay', 'Android Auto'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCWjS3oc2ZE6Oz-ttR4s7P4MK45_-KDhCtfA4_tYUGrvxc02XCVq9ktF2u2wjxqwRssaoLm53uQ7d3nqVw6GWTGHqIBU-XUQdg7qcEPMLFh-uRQOIpRV-_qJjMbXXulAaRmCQaYNgCWLG52Qvl-G_QpfYzI76ZvCXvkwqYLADctRIKELpdcxmIKCcBnRQtrvSwf-eF3uM0LYiFPSFaaUos5CtpF25yfLbJ8Jb6OaVn7YOuW6GgoOLsuxYNA1ABAf2KaQfKyUuMyblQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCyN93VJa7xCb51QxC--QVjWSfxUBqrEPX0Px88JEsXPjd3mIWhn8RNKZq-uKYUNzXUg4KrUufmVm-pACHeRnymu3ptcId9i89-Vktsk5mPiv0edlMYgeYgCGJ5Fs7xPFp1MRcMJff0CxCnCPpusPyl_sUq_4bqs7WECjQjfnPbYKr_ZOyJQiQIob1xkV2_MKX4nipBcA7xF5ekI2QeARqUCqobex_ih0Jky1iF2j8CVvnzw1RlgIHByW-oyaoZfqediN0QyJGG0Uw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCE8xe8ae3AXWD0djjC-ghyjTUMQcO1ZaNbLHINLPo9uKIvnw6X71vxYvhwhqLlgI9vAyFU-DVXx9zboXb6fUODzkDwUBNrVogmsc2t3GkwM9IS8LBWr9SaH8lathz5nQ40XmgDGkz1EF5EY62qDOf5kAm2MrlC_SrHVAJQefhShHIkoAmgm8CBsvep4cWK4KwCScZsGKtwpnmrgEYvEQSPb_37szwIWSS8wiEI6V7E-8YRHCoM3uIopgFaFAfhpBf5qbcPbMQp-iI',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuByx_h0PwcbARNo-4Cjk3rBNi5OEWtehNxrGEL2EC5l7OneAzqAx_HxShoi4hX_WYotH16MXGrqMQvqcy6o6Q3Pj56o7yjdHtjY3jfNu58IsJtJzhqhZXAODiQIRTHiyTj0aBRWjIEBSsxcFZWrA3UoRtAV5T8hC0nSHwk8DpeY_1EAYKl8c28_IV091ILFrBzs2WNBA3z5pI7Q7cecjnPiz2r1GDTyFFG3plC4WMlX-tRozEO9egp0Dko06ZCFAwofx9pp_PUpc4o',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuACXUKnaqnRHJKFr1BEWiEc0hm1-HwJKms1M0DFzt1HMMpXERGmEGhMP8aNZByuHEUTcQ4L3lrkY6HdAxWUh8ij8PSC8bTYh0UiJOsaN8ftpSV71skF5NPtCnPSgXeg2Z6bwjI_1j6hcCj8-MO0N5hIuOvfu2Jg-kaHdMUMUkGa0z3QjCu6HPyxabNeqZbDbUCqtJhK8hnYXxrGWdPV11VeGJ4tEPfXp5UsnCA9ooUd9E4i1fh049dW4-KbG1tdpZ71HjRthdlYRZw'
    ],
    mainImageIndex: 0,
    isFeatured: true,
    status: 'Disponível',
    views: 1245,
    createdAt: '2026-05-10T12:00:00Z'
  },
  {
    id: 'jeep-compass-22',
    brand: 'Jeep',
    model: 'Compass',
    version: 'Limited 2.0 Turbo Flex',
    year: 2022,
    modelYear: 2022,
    price: 129900,
    engine: '2.0 Turbo Flex',
    fuel: 'Flex',
    transmission: 'Automático',
    category: 'SUV',
    mileage: 28000,
    color: 'Cinza Metálico',
    plate: 'FPA2C88',
    description: 'Excelente estado de conservação, teto solar panorâmico, revisado integralmente na autorizada Jeep. Conforto extraordinário de suspensão e direção muito precisa.\n\n- Único dono\n- Garantia de fábrica ativa\n- Sem detalhes estéticos',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'ABS', 'Airbags', 'Central multimídia', 'Bluetooth', 'Câmera de ré', 'Sensor de estacionamento', 'Bancos de couro', 'Teto solar', 'Rodas de liga leve', 'Farol de neblina', 'Controle de estabilidade', 'Controle de tração', 'Chave presencial', 'Start Stop', 'Computador de bordo', 'Alarme', 'Retrovisores elétricos'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAp_hdqnR2DGxXbK6YvNYB6sbBuZ3uwTagpT8krDtIrgPAVGdqBG2jmBX9HF-BIlQdn_zV-hlYkJhxOYkVQeS3HfrwtuQDNfYSMZplP0b-hmmIzQFoHYg0Gb-LyBN4rIwIHBD4ADy-ocIYSrtrov-rR-L0erDfE4agb49fL8hrI2OuKH62euvJuSzaroCkjmc5zrNTmbmnc_InSe4fNxIwWixx81OpDXcynB317Kosi23PEf9uKIu7sqtMrD1HxzBWlTmUl2fNGyIY',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClJbDQrzpV5eys4HhQEikVsNV4uCbk9XIMIyEZKxP5zpzK36mKfVfbuPNDqeenJZoyitW6uo82RVqH6Kjf3sr2EdGQqP6z5l0mkiVw-_qWp_7D4hd05OY7k31668sHAh9c0qok-vNpx0naWkgKZ4XlZiQzK0hjAJFFGn3M291ZBXc0OXPqp6ybn7LM8L-YLeYa48JByOLW963bD3qYzZqrAiySzkgoBzyLkSjM5Wy7uAIEJn-GeNxHBAttVrGM4eMIqtNtt6YUtRk'
    ],
    mainImageIndex: 0,
    isFeatured: true,
    status: 'Disponível',
    views: 890,
    createdAt: '2026-05-15T15:30:00Z'
  },
  {
    id: 'toyota-corolla-21',
    brand: 'Toyota',
    model: 'Corolla',
    version: 'XEi 2.0 Dynamic Force',
    year: 2021,
    modelYear: 2021,
    price: 114900,
    engine: '2.0 Flex 177cv',
    fuel: 'Flex',
    transmission: 'Automático',
    category: 'Sedan',
    mileage: 40000,
    color: 'Branco Pérola',
    plate: 'TYC5F10',
    description: 'Espetacular sedã com a confiabilidade mecânica lendária da Toyota. Espaço interno impecável, extremamente conservado, possui manual de revisões do veículo em dia.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'ABS', 'Airbags', 'Central multimídia', 'Bluetooth', 'Câmera de ré', 'Sensor de estacionamento', 'Câmera de ré', 'Rodas de liga leve', 'Piloto automático', 'Start Stop', 'Chave presencial'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBJuiSFh_obhrWGzlsxYUpJQT7quggiiuFfIQiLPTAGwIUshwhxGRhjrq5bPLuloF6PXCd--kQ772foa0aiz_gkRGXmbD9otHru1euOAFXQ3q4LfKMu-3Bn9YKXBqta5dTyDHS4q4mmnRvZaFTeXeilvdJuElTGMLSC-tABXTtTuG6obXXBtepNuvAALeX-B_fiL1tukYJRsQ4tVIQb0RE0CSU5bEYrOBDz5wFgcxNkDF1ZNDO5HtaZeyJJrhh1o8seOua3RaS_-PM',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCUpJ4KiblzYS12P6gMLnLGCbST6K2vjte1YcLO0VEHpFqo6xBm6g0jUtPY0CzSBpSaWTrURaKuSn620wJKE3QLRZJ4s5--YlvScLw3OSQt8NewL5RpjM4O8h3Fa5DosbFD9H-uL0bmbp8Jei5rcxw_H-xxZF6AoQuM-jXa6DC3Feotw0twl_YAZovLNogMfaQpZWsy_18Y72ACL6415UIp2CAGADUvC4IYD71Q_wbgxl4sOAPwk5SWxix51pQ3I0UFDChXdHFurc4'
    ],
    mainImageIndex: 0,
    isFeatured: true,
    status: 'Disponível',
    views: 654,
    createdAt: '2026-05-18T10:15:00Z'
  },
  {
    id: 'audi-a3-20',
    brand: 'Audi',
    model: 'A3 Sedan',
    version: 'Prestige Plus 1.4 TFSI',
    year: 2020,
    modelYear: 2020,
    price: 139900,
    engine: '1.4 TFSI Turbo',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Sedan',
    mileage: 35000,
    color: 'Cinza Manhattan',
    plate: 'AUD0E50',
    description: 'Compacto de luxo de marca consagrada alemã. Super confortável, respostas imediatas do acelerador e excelente eficiência de combustível rodando na cidade ou estrada.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'ABS', 'Airbags', 'Central multimídia', 'Bluetooth', 'Sensor de estacionamento', 'Rodas de liga leve', 'Teto solar', 'Sensor de estacionamento', 'Configurações de direção'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAD9jGHWTlEzaekgweq_1efEZHx0IbvFazfUCc06eTt4ez3GY3Dd6AVX4K5oO_QLZbGGeRerQBT6q8UBqVLoMZ3Bny7ArAjFErVZ41wxSs9MAm02LYNlP_KJwgEa-lkaNgX5g-PS7Ffu5LJIMY4Rn_NQswIjHkWF73JL8j25kcmdc-Lu3WGlSlIpdeX5BEDfWf7Grtfbu98RF3qHrTd78DIjR9OKo4HGekOfvvfrY8t3KZm8tS-r--nNn5qLBmR5jNXZ8AuLvSAOQM'
    ],
    mainImageIndex: 0,
    isFeatured: true,
    status: 'Disponível',
    views: 978,
    createdAt: '2026-05-20T17:45:00Z'
  },
  {
    id: 'honda-hrv-21',
    brand: 'Honda',
    model: 'HR-V',
    version: 'EXL 1.8 Flex',
    year: 2021,
    modelYear: 2021,
    price: 108900,
    engine: '1.8 Flex',
    fuel: 'Flex',
    transmission: 'CVT',
    category: 'SUV',
    mileage: 33000,
    color: 'Verde Petróleo',
    plate: 'HHR3344',
    description: 'Perfeito utilitário compacto familiar, enorme modularidade interna de bancos traseiros Magic Seat, conforto exemplar da marca japonesa.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'ABS', 'Airbags', 'Central multimídia', 'Bluetooth', 'Câmera de ré', 'Bancos de couro'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD09-ca1dcSlDMwk9KzLLn2lxELI0rmQ-4lbDtIXNcaEsKjkOXpnbB8_rQTfywDkJq9cOh3Nt0U1pqs8pH1pPA56tQNMkskPjYACJAnWy5zSu7P0SkyGq6Jiic6hlNZZ9qq9Rlh7i8ZVOSRwgz8zSB8_Ysvq1g2JBVCvwG18G2Ge447AKh_hJzk82jkcYrINabmcXHSdp6SfAVphHfAdJV3CiAmDZFIoqE-HC5GtxwV0L7f2VOddXSxcaiM-28mwDSTleTUff4P5qY'
    ],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível',
    views: 412,
    createdAt: '2026-05-22T11:00:00Z'
  },
  {
    id: 'vw-tcross-22',
    brand: 'Volkswagen',
    model: 'T-Cross',
    version: 'Comfortline 200 TSI',
    year: 2022,
    modelYear: 2022,
    price: 98900,
    engine: '1.0 Turbo TSI',
    fuel: 'Flex',
    transmission: 'Automático',
    category: 'SUV',
    mileage: 26000,
    color: 'Laranja Sunset',
    plate: 'VWT2T80',
    description: 'Design super dinâmico, motor turbo eficiente de respostas espertas, painel digital Active Info Display, ar climatronic automático.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas', 'Central multimídia', 'Sensor de estacionamento', 'Computador de bordo', 'Turbo'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAPvBRb5MqqivESnVf74LA-qVTdCNjizSXMvpdrVI8uUHYB36Udbw0NnNLqO-b9etNjJjrEhL63cbe4u7MJW3Fl4vwLEd33u6DqNnbJLql1tZKSfFckTE6fHYMETOXKcXh6Xt2ryOFIaFGSouKNHbM5S7kcLz8FB9wuoYWw6Yn9os7Gm-KyjayBSMtZneknZoIEALAyklqhpM7RcrC9GodeVP38gbrIPirbCQyej2FZHTeO58X6sLm3V1P__8LqtQ0dnenJXOHG9GQ'
    ],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível',
    views: 298,
    createdAt: '2026-05-25T09:20:00Z'
  },
  {
    id: 'bmw-m4-22',
    brand: 'BMW',
    model: 'M4 Coupe',
    version: 'Competition 3.0 Biturbo',
    year: 2022,
    modelYear: 2022,
    price: 590000,
    engine: '3.0 L6 Biturbo 510cv',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Esportivo',
    mileage: 12000,
    color: 'Branco Alpine',
    plate: 'BMW4M22',
    description: 'Máquina insana de performance alemã com tração esportiva, acabamento premium de grife, volante M-Sport e interior recheado de materiais nobres.',
    options: ['Ar-condicionado', 'Direção elétrica', 'Bancos de couro', 'Rodas de liga leve', 'Controle de estabilidade', 'Som premium', 'Paddle Shift', 'Start Stop', 'Chave presencial'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCu8CYAcXl9NA9T3fh_0c24ACVkHDggwf7qi5zuh6msI7eOFPtjdLF8A3-PCLtDxP7rX0C7yuZgijf2oZa-XmHFTtaMJQWQJ62XAwixdHi3v4d-zVos1jnPslhokQeHWOyr-DYq-LW3592oY5oz78OVb4NQ-DGKfYhHkPP4ho0CRYeMnG-Gv4jD0GCBxTs__TIyGwTGK9QyMdOe28ZEFDQhE4Y9SSrPC3HwzhkBTIuQoC5ExLfiMxLWbxrMYyOOgcFrvvvTY2rxwjI'
    ],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível',
    views: 1450,
    createdAt: '2026-05-26T14:10:00Z'
  },
  {
    id: 'mercedes-amg-gt-20',
    brand: 'Mercedes-Benz',
    model: 'Mercedes-AMG GT',
    version: 'GT S v8 4.0 BiTurbo',
    year: 2020,
    modelYear: 2020,
    price: 780000,
    engine: '4.0 V8 BiTurbo 522cv',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Esportivo',
    mileage: 24000,
    color: 'Preto Matte Satin',
    plate: 'AMG4080',
    description: 'Exclusividade brutal. Capô longo clássico, aerofólio ativo retrátil, ronco grave memorável do motor montado artesanalmente AMG.',
    options: ['Ar-condicionado', 'Direção hidráulica', 'Vidros elétricos', 'Airbags', 'Central multimídia', 'Bancos de couro', 'Rodas de liga leve', 'Piloto automático', 'Paddle Shift', 'Turbo', 'Som premium'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAwWTFlbtlkFUWEwQbMM0piXTCLGkI-It5-uN5XMeJiEoV8Y0dLVGqIC1aUsC0rCYu3xGUekz2qYgrcVizusOUn1rx81tjEufjC1O6kYINhlH_VLk-d3w783byKc4hb4gl4dbxBCIXSZgq1k-gYX7GxMJTaQd26mR1zVwgbGHi6tTI6rr2je_8Ra-0uHB9z90NSlJlK0HKaw7jf26hs0_WI9XFDhEumPGCGeKzTr9BYWP38P2tXXAAsifBBRBTUJj90EBTxDJoogKM'
    ],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível',
    views: 1399,
    createdAt: '2026-05-27T16:00:00Z'
  },
  {
    id: 'porsche-718-22',
    brand: 'Porsche',
    model: 'Porsche 718 Cayman',
    version: 'Cayman 2.0 PDK',
    year: 2022,
    modelYear: 2022,
    price: 510000,
    engine: '2.0 Boxer 4 cil. Turbo',
    fuel: 'Gasolina',
    transmission: 'Automático',
    category: 'Esportivo',
    mileage: 5300,
    color: 'Amarelo Racing',
    plate: 'BOX7180',
    description: 'Esportivo com distribuição de peso central ideal de motor. Ágil nas curvas, acelerações precisas e um visual dinâmico que arranca suspiros em qualquer avenida.',
    options: ['Ar-condicionado', 'Vidros elétricos', 'ABS', 'Airbags', 'Câmera de ré', 'Bancos de couro', 'Rodas de liga leve', 'Computador de bordo', 'Paddle Shift'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDSM2EKX63CKK_DP_HQBWG84NidV2dWqnjWAFmcWHnQi9-hqa2xJO0XJSKCYx6XQsTzQqLhpWNwpQQAzIHgtYB1_6kruvXNq5sZrx8t02pffahblbfUJVQ_Fi0wl8lydanuvUemQJQW1i8bJargK4eLaDWlk9Yz2aOZNszHXwwfHPuLxjcpWeLEUqbb-NFFau2eYWL6C32ce9FHnMK28Jva1U5GSyDwkwKipjP1PQuB9fVnfQEROyuEexTsJfXihQlgJzg_GxE4x_M'
    ],
    mainImageIndex: 0,
    isFeatured: false,
    status: 'Disponível',
    views: 742,
    createdAt: '2026-05-28T09:00:00Z'
  }
];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-1',
    vehicleId: 'jeep-compass-22',
    vehicleLabel: 'Jeep Compass - 2022',
    clientName: 'Fernando Almeida',
    whatsapp: '11988887766',
    email: 'fernando.almeida@gmail.com',
    message: 'Olá, tenho interesse neste veículo Jeep Compass. Qual é a avaliação de troca?',
    type: 'WhatsApp',
    status: 'Novo',
    createdAt: '2026-05-28T11:40:00Z'
  },
  {
    id: 'lead-2',
    vehicleId: 'toyota-corolla-21',
    vehicleLabel: 'Toyota Corolla - 2021',
    clientName: 'Juliana Mendes',
    whatsapp: '21977771234',
    email: 'juliana.mendes@uol.com.br',
    message: 'Gostaria de simular o financiamento do Corolla em 48x.',
    type: 'Financiamento',
    status: 'Novo',
    createdAt: '2026-05-28T11:27:00Z'
  },
  {
    id: 'lead-3',
    vehicleId: 'toyota-corolla-21',
    vehicleLabel: 'Toyota Corolla - 2021',
    clientName: 'Rafael Costa',
    whatsapp: '31966665555',
    email: 'rafael.costa@yahoo.com.br',
    message: 'Avaliação física para troca de veículo do meu usado.',
    type: 'Formulário',
    status: 'Em Atendimento',
    createdAt: '2026-05-28T10:42:00Z'
  }
];

export const INITIAL_FINANCING_APPS: FinancingRequest[] = [
  {
    id: 'app-1',
    vehicleId: 'toyota-corolla-21',
    vehicleLabel: 'Toyota Corolla',
    clientName: 'Juliana Mendes',
    whatsapp: '21977771234',
    cpf: '123.456.789-00',
    entryValue: 30000,
    installments: 48,
    status: 'Pendente',
    createdAt: '2026-05-28T11:27:00Z'
  }
];

export const DEFAULT_COMPANY: CompanySettings = {
  name: 'PREMIUM MOTORS',
  logo: '',
  coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgJ7S7gtoJQ53fGyGeYWCro1l94rWunu_44JkGnJopT-T7rUsNVqMO7Bi3V2Ptk4M-xyuQkj-lRgFYl-biIukctpSaYQ_VZcxxQ_5A1fgDZ-ccYXaw8fq4jr5kUT8paxrjTNvuNtDOQsk270_0KIbNGEauaxGYmTEkyNbelb8IezPacG2BwxRS_rkKEOTLUfvosy0Ixc7hELRZa8bxDPlWY1zfiyujuyEYmdeEZ0kLAHAfZO9mkSu_vPwHRifkbPIPnThV5Uy-XWE',
  description: 'Há mais de 10 anos no mercado, a Premium Motors se destaca pela transparência, qualidade dos veículos e atendimento personalizado. Encontre sofisticação e procedência com taxas imbatíveis.',
  whatsapp: '11987654321',
  phone: '(11) 98765-4321',
  email: 'contato@premiummotors.com.br',
  address: 'Av. das Nações Unidas, 12.345 - Brooklin - São Paulo - SP',
  googleMapsLink: 'https://maps.google.com',
  workingHours: 'Seg a Sex: 09h às 18h | Sáb: 09h às 13h',
  facebook: 'https://facebook.com/premiummotors',
  instagram: 'https://instagram.com/premiummotors',
  youtube: 'https://youtube.com',
  
  // Default Colors
  primaryColor: '#D4AF37',
  secondaryColor: '#121214',
  backgroundColor: '#050505',
  headerColor: '#1c1b1b',
  textColor: '#e5e2e1',
  
  // SEO
  seoTitle: 'PREMIUM MOTORS | Carros de Luxo e Alta Performance em São Paulo',
  seoDescription: 'Encontre os melhores veículos importados e nacionais premium. Porsche, Audi, BMW, Mercedes em destaque com as taxas mais baixas e aprovação rápida de financiamento.',
  pixelMetaCode: 'fbq("init", "1234567890");',
  googleAnalyticsId: 'G-XXXXXXXXXX',
  googleTagManagerCode: '<!-- Google Tag Manager -->\n<!-- End Google Tag Manager -->',
  
  // Performance
  totalVisits: 45280
};

export const INITIAL_BANNERS: HomeBanner[] = [
  {
    id: 'banner-principal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBgJ7S7gtoJQ53fGyGeYWCro1l94rWunu_44JkGnJopT-T7rUsNVqMO7Bi3V2Ptk4M-xyuQkj-lRgFYl-biIukctpSaYQ_VZcxxQ_5A1fgDZ-ccYXaw8fq4jr5kUT8paxrjTNvuNtDOQsk270_0KIbNGEauaxGYmTEkyNbelb8IezPacG2BwxRS_rkKEOTLUfvosy0Ixc7hELRZa8bxDPlWY1zfiyujuyEYmdeEZ0kLAHAfZO9mkSu_vPwHRifkbPIPnThV5Uy-XWE',
    title: 'SEU PRÓXIMO CARRO',
    subtitle: 'ESTÁ AQUI',
    active: true
  }
];
