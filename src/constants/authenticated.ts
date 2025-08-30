import {makeVar} from '@apollo/client';


//this variable would be responsible for storing the global state of whether
//we are logged in or not.
//by default we make this variable as false.
export const authenticatedVar = makeVar(false);