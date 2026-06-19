import { Body, Controller, Delete, Get, Post, Param, Put } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
    ///ingeccion de dependencias
    constructor(private readonly usersService: UsersService) {}

        @Get()
        findAll(){
            return this.usersService.findAll();
        }
        @Post()
        create(@Body() user:string){
            return this.usersService.save(user)
        }
        @Post()
        save(@Body() body){
            return this.usersService.save(body);
        }
        @Delete(':id')
        deleteUser(@Param('id') id: string) {
            let aux = Number(id);
            return this.usersService.delete(aux);
        }
        @Get()
  obtenerTodos() {
    return this.usersService.findAll();
  }
        ////crear un endpoint tipo get para buscar por nombre
        @Get('nombre/:nombre')
  buscarPorNombre(@Param('nombre') nombre: string) {
    return this.usersService.buscarPorNombre(nombre);
  }

       ///Crear un endpoint tipo Put para actualizar un registro por posición (id)
      @Put(':id')
  actualizarUsuario(@Param('id') id: number, @Body() datos: any) {
    return this.usersService.actualizarUsuario(id, datos);
  }
//Crear un endpoint que elimine por nombre
@Delete('nombre/:nombre')
  eliminarPorNombre(@Param('nombre') nombre: string) {
    return this.usersService.eliminarPorNombre(nombre);
  }

    }

