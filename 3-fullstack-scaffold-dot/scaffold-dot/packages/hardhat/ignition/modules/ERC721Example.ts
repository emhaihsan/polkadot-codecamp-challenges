import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const ERC721ExampleModule = buildModule("ERC721ExampleModule", (m) => {
  const defaultOwner = m.getAccount(0);
  const owner = m.getParameter("owner", defaultOwner);
  const erc721Example = m.contract("ERC721Example", [owner]);

  return { erc721Example };
});

export default ERC721ExampleModule;
