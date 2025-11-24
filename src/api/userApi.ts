import * as qs from 'qs'
import { BaseAPI } from "./base"

export class UserApi extends BaseAPI {
  login(username: string, password: string) {
    const data = qs.stringify({ username, password })

    return this.axios.post(`${this.basePath}/api/login`, data, {
      headers: {
        ...this.configuration.baseOptions?.headers,
        'Content-Type': 'application/x-www-form-urlencoded',
      }
    })
  }

  logout() {
    return this.axios.post(`${this.basePath}/api/logout`)
  }
}
