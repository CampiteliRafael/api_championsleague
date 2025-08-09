import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';
import { PlayerPosition, MatchStatus } from '../types';

export const validatePagination = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { page, limit } = req.query;

  if (page && (isNaN(Number(page)) || Number(page) < 1)) {
    throw new AppError('Página deve ser um número positivo', 400);
  }

  if (limit && (isNaN(Number(limit)) || Number(limit) < 1 || Number(limit) > 100)) {
    throw new AppError('Limit deve ser um número entre 1 e 100', 400);
  }

  next();
};

export const validateTeamFilters = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { country, search } = req.query;

  if (country && typeof country !== 'string') {
    throw new AppError('País deve ser uma string', 400);
  }

  if (search && typeof search !== 'string') {
    throw new AppError('Termo de busca deve ser uma string', 400);
  }

  next();
};

export const validatePlayerFilters = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { teamId, position, nationality, minAge, maxAge, search } = req.query;

  if (teamId && typeof teamId !== 'string') {
    throw new AppError('ID do time deve ser uma string', 400);
  }

  if (position && !Object.values(PlayerPosition).includes(position as PlayerPosition)) {
    throw new AppError('Posição inválida. Use: GK, DEF, MID, FWD', 400);
  }

  if (nationality && typeof nationality !== 'string') {
    throw new AppError('Nacionalidade deve ser uma string', 400);
  }

  if (minAge && (isNaN(Number(minAge)) || Number(minAge) < 16 || Number(minAge) > 50)) {
    throw new AppError('Idade mínima deve ser um número entre 16 e 50', 400);
  }

  if (maxAge && (isNaN(Number(maxAge)) || Number(maxAge) < 16 || Number(maxAge) > 50)) {
    throw new AppError('Idade máxima deve ser um número entre 16 e 50', 400);
  }

  if (minAge && maxAge && Number(minAge) > Number(maxAge)) {
    throw new AppError('Idade mínima não pode ser maior que a idade máxima', 400);
  }

  if (search && typeof search !== 'string') {
    throw new AppError('Termo de busca deve ser uma string', 400);
  }

  next();
};

export const validateMatchFilters = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { teamId, round, status, dateFrom, dateTo } = req.query;

  if (teamId && typeof teamId !== 'string') {
    throw new AppError('ID do time deve ser uma string', 400);
  }

  if (round && typeof round !== 'string') {
    throw new AppError('Rodada deve ser uma string', 400);
  }

  if (status && !Object.values(MatchStatus).includes(status as MatchStatus)) {
    throw new AppError('Status inválido. Use: scheduled, live, finished, postponed, cancelled', 400);
  }

  if (dateFrom && isNaN(Date.parse(dateFrom as string))) {
    throw new AppError('Data inicial inválida. Use formato ISO 8601', 400);
  }

  if (dateTo && isNaN(Date.parse(dateTo as string))) {
    throw new AppError('Data final inválida. Use formato ISO 8601', 400);
  }

  if (dateFrom && dateTo && new Date(dateFrom as string) > new Date(dateTo as string)) {
    throw new AppError('Data inicial não pode ser posterior à data final', 400);
  }

  next();
};

export const validateId = (paramName: string = 'id') => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const id = req.params[paramName];

    if (!id || typeof id !== 'string' || id.trim().length === 0) {
      throw new AppError(`${paramName} é obrigatório e deve ser uma string válida`, 400);
    }

    next();
  };
};

export const validateTopLimit = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { limit } = req.query;

  if (limit && (isNaN(Number(limit)) || Number(limit) < 1 || Number(limit) > 50)) {
    throw new AppError('Limit deve ser um número entre 1 e 50', 400);
  }

  next();
};

export const validateAgeRange = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { minAge, maxAge } = req.params;

  if (isNaN(Number(minAge)) || Number(minAge) < 16 || Number(minAge) > 50) {
    throw new AppError('Idade mínima deve ser um número entre 16 e 50', 400);
  }

  if (isNaN(Number(maxAge)) || Number(maxAge) < 16 || Number(maxAge) > 50) {
    throw new AppError('Idade máxima deve ser um número entre 16 e 50', 400);
  }

  if (Number(minAge) > Number(maxAge)) {
    throw new AppError('Idade mínima não pode ser maior que a idade máxima', 400);
  }

  next();
};

export const validatePosition = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { position } = req.params;

  if (!Object.values(PlayerPosition).includes(position as PlayerPosition)) {
    throw new AppError('Posição inválida. Use: GK, DEF, MID, FWD', 400);
  }

  next();
};

export const validateMatchStatus = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { status } = req.params;

  if (!Object.values(MatchStatus).includes(status as MatchStatus)) {
    throw new AppError('Status inválido. Use: scheduled, live, finished, postponed, cancelled', 400);
  }

  next();
};