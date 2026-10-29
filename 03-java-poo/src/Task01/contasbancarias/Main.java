package Task01.contasbancarias;

public class Main {
    public static void main(String[] args) {
        ContaCorrente corrente = new ContaCorrente("Henry", "001", 500);
        ContaPoupanca poupanca = new ContaPoupanca("Henry", "002");
        ContaBancaria[] contas = {corrente, poupanca};

        System.out.println("=== Contas Bancarias ===");
        for (ContaBancaria conta : contas) {
            conta.depositar(1000);
            conta.sacar(200);
            System.out.println("Conta: " + conta.getNumeroConta());
            System.out.println("Saldo apos deposito de 1000 e saque de 200: " + conta.getSaldo());
        }

        System.out.println("Saque de 1000 na conta corrente:");
        corrente.sacar(1000);
        System.out.println("Saldo da conta corrente: " + corrente.getSaldo());

        System.out.println("Saque de 1000 na poupanca:");
        poupanca.sacar(1000);
        System.out.println("Saldo da poupanca: " + poupanca.getSaldo());

        poupanca.renderRendimento(1);
        System.out.println("Saldo da poupanca apos rendimento de 1%: " + poupanca.getSaldo());
    }
}
