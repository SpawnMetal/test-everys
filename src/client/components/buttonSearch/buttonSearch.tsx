import {observer} from 'mobx-react-lite'
import {store} from '../../stores/store'

export const ButtonSearch = observer(() => {
  const handleClick = () => {
    store.addCount()
  }

  return <button onClick={handleClick}>Click me! {store.getCount()}</button>
})
