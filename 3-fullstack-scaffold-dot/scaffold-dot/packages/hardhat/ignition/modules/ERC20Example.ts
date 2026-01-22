import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ERC20ExampleModule = buildModule("ERC20ExampleModule", (m) => {
  const defaultOwner = m.getAccount(0);
  const owner = m.getParameter("owner", defaultOwner);
  const erc20Example = m.contract("ERC20Example", [owner]);

  return { erc20Example };
});

export default ERC20ExampleModule;
