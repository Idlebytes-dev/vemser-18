package Task01.sisgestimobiliaria;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Imovel[] portifolio = new Imovel[2];

        for (int i = 0; i < portifolio.length; i++) {
            System.out.println("1 - Apartamento | 2 - Casa");
            int tipo = sc.nextInt();
            sc.nextLine();

            if (tipo != 1 && tipo != 2)  {
                System.out.println("Tipo invalido");
                i--;
                continue;
            }

            System.out.println("Digite o endereco: ");
            String endereco = sc.nextLine();

            System.out.println("Digite a area total: ");
            double areaTotal = sc.nextDouble();

            System.out.println("Digite o valor base de aluguel: ");
            double valorBaseAluguel = sc.nextDouble();

            if (tipo == 1){
                System.out.println("Numero do andar");
                int numeroAndar = sc.nextInt();
                sc.nextLine();

                System.out.println("Digite o valor do condominio: ");
                double valorCondominio = sc.nextDouble();

                portifolio[i] = new Apartamento(
                        endereco, areaTotal, valorBaseAluguel,
                        numeroAndar, valorCondominio
                );
            } else {
                System.out.println("Digite o tamanho do quintal: ");
                double tamanhoQuintal = sc.nextDouble();
                sc.nextLine();

                System.out.println("Possui piscina? (s/n)");
                boolean possuiPiscina = sc.next().equalsIgnoreCase("s");

                portifolio[i] = new Casa(
                        endereco, areaTotal, valorBaseAluguel,
                        tamanhoQuintal, possuiPiscina
                );
            }
        }

        for (int i = 0; i < portifolio.length; i++) {
            Imovel imovel = portifolio[i];
            System.out.println("Endereco: " + imovel.getEndereco());
            System.out.println("Valor total a ser alugado: " + imovel.calcularValorTotalLocacao());
        }
    }
}
