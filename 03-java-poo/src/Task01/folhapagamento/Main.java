package Task01.folhapagamento;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in).useLocale(Locale.US);

        //Cadastro de um carro e um caminhao
        System.out.println("=== Cadastro Veiculos ===");

        //Cadastro do carro:
        System.out.println("Digite o modelo do carro: ");
        String modelo = sc.nextLine();

        System.out.println("Digite a marca do carro: ");
        String marca = sc.nextLine();

        System.out.println("Digite o ano de fabricacao do carro: ");
        int anoFabricacao = sc.nextInt();

        System.out.println("Digite o preco base do carro: ");
        double precoBase = sc.nextDouble();

        System.out.println("Digite a quantidade de portas do carro: ");
        int quantidadePortas = sc.nextInt();
        sc.nextLine();


        //TODO: Fix input buffer bug
        System.out.println("Digite se o carro tem ar condicionado (s/n): ");
        String resposta = sc.nextLine();

        boolean temArCondicionado;
        if (resposta.equalsIgnoreCase("s")) {
            temArCondicionado = true;
        } else if (resposta.equalsIgnoreCase("n")) {
            temArCondicionado = false;
        } else {
            System.out.println("Resposta invalida!");
            return;
        }

        Carro carro = new Carro(modelo, marca, anoFabricacao, precoBase, quantidadePortas, temArCondicionado);

        //Cadastro do caminhao:
        System.out.println("Digite o modelo do caminhao: ");
        modelo = sc.nextLine();

        System.out.println("Digite a marca do caminhao: ");
        marca = sc.nextLine();

        System.out.println("Digite o ano de fabricacao do caminhao: ");
        anoFabricacao = sc.nextInt();

        System.out.println("Digite o preco base do caminhao: ");
        precoBase = sc.nextDouble();

        System.out.println("Digite a capacidade de carga do caminhao: ");
        double capacidadeCargaToneladas = sc.nextDouble();

        System.out.println("Digite a quantidade de eixos do caminhao: ");
        int quantidadeEixos = sc.nextInt();

        Caminhao caminhao = new Caminhao(modelo, marca, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos);

        System.out.println("Cadastro realizado com sucesso!");

        double impostoCarro = carro.calcularImposto();
        double impostoCaminhao = caminhao.calcularImposto();

        System.out.println("Imposto do carro: " + impostoCarro);
        System.out.println("Imposto do caminhao: " + impostoCaminhao);

    }
}
