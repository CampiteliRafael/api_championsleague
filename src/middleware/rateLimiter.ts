import rateLimit from 'express-rate-limit';

// Rate limiter geral
export const generalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutos
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'), // 100 requests por IP
  message: {
    success: false,
    error: {
      code: '429',
      message: 'Muitas requisições. Tente novamente em alguns minutos.'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiter mais restritivo para endpoints de simulação
export const simulationLimiter = rateLimit({
  windowMs: 60000, // 1 minuto
  max: 5, // 5 requests por minuto
  message: {
    success: false,
    error: {
      code: '429',
      message: 'Limite de simulações excedido. Aguarde 1 minuto.'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate limiter para endpoints de busca intensiva
export const searchLimiter = rateLimit({
  windowMs: 60000, // 1 minuto
  max: 30, // 30 requests por minuto
  message: {
    success: false,
    error: {
      code: '429',
      message: 'Muitas buscas realizadas. Aguarde um momento.'
    }
  },
  standardHeaders: true,
  legacyHeaders: false,
});