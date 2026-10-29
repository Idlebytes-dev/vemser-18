package Task01.contasbancarias;

public class ContaPoupanca extends ContaBancaria{

    public ContaPoupanca(String titular, String numeroConta) {
        super(titular, numeroConta);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa / 100;
            depositar(rendimento);
        }
    }
}
