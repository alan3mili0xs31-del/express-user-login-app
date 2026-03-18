import axios, {AxiosError} from 'axios';

import {faker} from '@faker-js/faker';
import type { User } from './models/user.model.js';

(async ()=>{
  console.clear();

  try {

    const createResult = await axios.post<User>('http://localhost:3500/api/v1/auth/login',
      JSON.stringify({username: 'alan01', password: 'jalfjlads'}), {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );
    console.log("New user", createResult.data);
      }
  catch (error) {
    console.log('ocurrio un error');
    //console.log(Object.keys(error as object));
    console.log((error as AxiosError).response?.data ?? 'Who knows');
  }
  })();
