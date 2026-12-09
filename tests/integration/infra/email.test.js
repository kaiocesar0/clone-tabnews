import email from "infra/email.js";
import orchestrator from "tests/orchestrator.js";

beforeAll(async () => {
  await orchestrator.waitForAllServices();
});

describe("infra/email.js", () => {
  test("send", async () => {
    await orchestrator.deleteAllEmails();

    await email.send({
      from: "FinTab <clone-tabnews@souzadevx.com.br>",
      to: "contato@curso.com",
      subject: "Teste de assunto",
      text: "Teste de corpo.",
    });

    await email.send({
      from: "FinTab <clone-tabnews@souzadevx.com.br>",
      to: "contato@curso.com",
      subject: "Último email enviado",
      text: "Corpo do último email enviado.",
    });

    const lastEmail = await orchestrator.getLastEmail();

    expect(lastEmail.sender).toBe("<clone-tabnews@souzadevx.com.br>");
    expect(lastEmail.recipients[0]).toBe("<contato@curso.com>");
    expect(lastEmail.subject).toBe("Último email enviado");
    expect(lastEmail.text.trim()).toBe("Corpo do último email enviado.");
  });
});
