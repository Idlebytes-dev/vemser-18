package Task01.jogorpg;

public class Main {
    public static void main(String[] args) {
        Guerreiro guerreiro = new Guerreiro("Guerreiro", 100, 1);
        Mago mago = new Mago("Mago", 100, 1, 20);
        Arqueiro arqueiro = new Arqueiro("Arqueiro", 100, 1);

        System.out.println("=== Combate RPG ===");

        int dano = guerreiro.atacar();
        mago.receberDano(dano);
        System.out.println("Guerreiro atacou o mago com " + dano + " de dano.");

        dano = mago.ataqueEspecial();
        arqueiro.receberDano(dano);
        System.out.println("Mago atacou o arqueiro com " + dano + " de dano.");

        dano = arqueiro.atacar();
        guerreiro.receberDano(dano);
        System.out.println("Arqueiro atacou o guerreiro com " + dano + " de dano.");

        Personagem[] personagens = {guerreiro, mago, arqueiro};
        for (Personagem personagem : personagens) {
            System.out.println(personagem.getNome() + " - Vida: " + personagem.getVida());
        }
        System.out.println("Mana restante do mago: " + mago.getMana());
    }
}
