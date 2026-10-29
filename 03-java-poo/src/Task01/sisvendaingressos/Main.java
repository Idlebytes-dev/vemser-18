package Task01.sisvendaingressos;

import java.util.ArrayList;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        int opcao;
        do {
            System.out.println("=== Cadastro Ingressos ===");
            System.out.println("1 - Cadastrar Ingresso");
            System.out.println("2 - Listar Ingressos");
            System.out.println("0 - Sair");
            opcao = sc.nextInt();
            sc.nextLine();

            switch (opcao) {
                case 1:
                    System.out.println("Tipo de ingresso: ");
                    System.out.println("1 - Comum");
                    System.out.println("2 - VIP");
                    System.out.println("3 - Meia Entrada");
                    int tipo = sc.nextInt();
                    sc.nextLine();

                    if (tipo < 1 || tipo > 3) {
                        System.out.println("Tipo invalido");
                        continue;
                    }

                    System.out.println("Nome do evento: ");
                    String nomeEvento = sc.nextLine();

                    System.out.println("Preco base: ");
                    double precoBase = sc.nextDouble();

                    switch (tipo) {
                        case 1:
                            ingressos.add(new Ingresso(nomeEvento, precoBase));
                            break;

                        case 2:
                            System.out.println("Valor do camarote: ");
                            double valorCamarote = sc.nextDouble();
                            System.out.println("Tem open bar? (s/n)");
                            boolean temOpenBar = sc.next().equalsIgnoreCase("s");
                            sc.nextLine();

                            ingressos.add(new IngressoVIP(
                                    nomeEvento, precoBase,
                                    valorCamarote, temOpenBar
                            ));
                            break;

                        case 3:
                            sc.nextLine();
                            System.out.println("Documento comprobatorio: ");
                            String documentoComprobatorio = sc.nextLine();

                            System.out.println("Percentual de desconto: ");

                            double percentual = sc.nextDouble();
                            double percentualDesconto = percentual / 100;

                            ingressos.add(new IngressoMeia(
                                    nomeEvento, precoBase,
                                    documentoComprobatorio, percentualDesconto
                            ));
                            break;
                    }
                    System.out.println("Ingresso cadastrado com sucesso!");
                    break;

                case 2:
                    System.out.println("=== Lista de Ingressos ===");
                    for (Ingresso ingresso : ingressos) {
                        System.out.println("\nEvento: " + ingresso.getNomeEvento());
                        System.out.println("Valor Final: " + ingresso.calcularPrecoFinal());
                    }
                    break;
            }

        } while (opcao != 0);

    }
}

