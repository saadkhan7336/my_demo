import {createStore,combineReducers} from 'redux'
import updateReducer from './reducers/reducer';

const rootReducer=combineReducers({
    counter:updateReducer
})



export const store=createStore(rootReducer);