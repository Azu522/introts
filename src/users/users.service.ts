import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    
    private users:string []= [];

    findAll() {
        return this.users;
    }
    save(user) { 
        this.users.push(user);
        return user;
    }
    delete(id: number){
        if (id !== -1) {
            this.users.splice(id, 1);
        }
        return { message: 'usuario eliminado'
        };
    }

//Crear un endpoint tipo get para buscar por nombre
    buscarPorNombre(nombre: string) {
  return this.users.find(user => user === nombre);
}


///Crear un endpoint tipo Put para actualizar un registro por posición (id)
actualizarUsuario(id: number, datos: string) {
  Object.assign(this.users[id],datos)
  
  return this.users[id];
}
//Crear un endpoint que elimine por nombre
eliminarPorNombre(nombre: string) {
  const index = this.users.findIndex(user => user === nombre);

  if (index !== -1) {
    return this.users.splice(index, 1);
  }

  return { mensaje: "Usuario no encontrado" };
}
}
