class Caminante {

    constructor(c_) {
        this.x = random(width);
        this.y = random(height);
        this.dx;
        this.dy;
        this.dir = radians(random(360));
        this.vel = 3;
        this.t = 10;
        this.c = c_;

        this.noff = random(10000);
    }

    //-----------------------------------------------------------------

    actualizar(pitch) {
        this.vel = map(pitch, 0, 1, 2, 20);
    }

    actualizarLento(pitch) {
        this.vel = map(pitch, 0, 1, 0.5, 3);
    }



    //-----------------------------------------------------------------

    dibujar() {
        stroke(this.c);
        strokeWeight(10);
        line(this.x - this.dx, this.y - this.dy, this.x, this.y);
    }

    //-----------------------------------------------------------------

    mover() {
        
        // Un valor más chico (ej: 0.005) hace curvas más largas y abiertas.
        // Un valor más grande (ej: 0.02) hace rulos más cerrados.
        this.noff += 0.008;

        let valorNoise = noise(this.noff, this.x * 0.003, this.y * 0.003);

        // En lugar de darle los 360 grados de golpe, hacemos que altere la dirección actual 
        // sumando o restando un ángulo pequeño (equivalente a curvas fluidas).
        let anguloGiro = map(valorNoise, 0, 1, radians(-4), radians(4));
        this.dir += anguloGiro;

        this.dx = this.vel * cos(this.dir);
        this.dy = this.vel * sin(this.dir);

        this.x += this.dx;
        this.y += this.dy;
    }

    //-----------------------------------------------------------------

    comprobarLimites() {
        if (this.x < 0 || this.x > width) {
            this.dir = PI - this.dir;
        }
        if (this.y < 0 || this.y > height) {
            this.dir = -this.dir;
        }
    }
    /*mover() {

        //valor = noise((this.x+frameCount*10)*escalaNoise, (this.y+frameCount*10)*escalaNoise);

        //this.dir = map(valor,0,1,0,radians(360));
        this.dir += radians(random(-18, 18));

        this.dx = this.vel * cos(this.dir);
        this.dy = this.vel * sin(this.dir);

        this.x += this.dx;
        this.y += this.dy;
    }

    //-----------------------------------------------------------------

    comprobarLimites() {
        if (this.x < 0 || this.x > width) {
            this.dir = PI - this.dir;
        }
        if (this.y < 0 || this.y > height) {
            this.dir = -this.dir;
        }
    }*/
}
