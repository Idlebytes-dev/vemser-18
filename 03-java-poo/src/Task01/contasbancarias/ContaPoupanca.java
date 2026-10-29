package Task01.contasbancarias;

public class ContaPoupanca extends ContaBancaria{

    public ContaPoupanca(String titular, String numeroConta) {
        super(titular, numeroConta);
    }

    @Override
    public void sacar(double valor) {
        if ((getSaldo() - valor) < 0){
            System.out.println("Saldo insuficiente!");
            return;
        }
        super.sacar(valor);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa / 100;
            depositar(rendimento);
        }
    }
}
