import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
    createUSer(){
        return {message : 'User created!'}
    }
}
