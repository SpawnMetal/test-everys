import {makeAutoObservable} from 'mobx'

class Store {
  count = 0

  constructor() {
    makeAutoObservable(this)
  }

  addCount = () => {
    this.count++
  }

  getCount = () => {
    return this.count
  }
}

export const store = new Store()
