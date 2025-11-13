export type UserModel = {
  id: number,
  name: string,
  avatar: string,
  details: {
    city: string,
    company: string,
    position: string
  }
}
