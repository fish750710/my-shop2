import service from '../request'

export const GetBanner = (): Promise<any> => {
  return service.get('/api/web/banner')
}
