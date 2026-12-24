import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community', () => {
    const created = service.create({
      name: 'Green Future',
      description: 'Environmental activities',
      type: 'environment',
    });

    expect(created.id).toBeDefined();
    expect(created.createdAt).toBeInstanceOf(Date);
    expect(service.findOne(created.id)).toEqual(created);
  });

  it('filters communities by name without case sensitivity', () => {
    service.create({ name: 'Green Future', description: 'A', type: 'environment' });
    service.create({ name: 'Book Club', description: 'B', type: 'social' });

    expect(service.findAll('green')).toHaveLength(1);
    expect(service.findAll('GREEN')[0].name).toBe('Green Future');
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => service.findOne('missing-id')).toThrow(NotFoundException);
  });
});
