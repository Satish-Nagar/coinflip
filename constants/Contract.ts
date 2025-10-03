export const ContractAddress = "0xbb36329fbba8a84818c51724ea97e01e9c427584";
export const CONTRACTABI = [
    {
      ""inputs"": [],
      ""stateMutability"": ""nonpayable"",
      ""type"": ""constructor""
    },
    {
      ""anonymous"": false,
      ""inputs"": [
        {
          ""indexed"": false,
          ""internalType"": ""address"",
          ""name"": ""player"",
          ""type"": ""address""
        },
        {
          ""indexed"": false,
          ""internalType"": ""bool"",
          ""name"": ""won"",
          ""type"": ""bool""
        },
        {
          ""indexed"": false,
          ""internalType"": ""uint256"",
          ""name"": ""amount"",
          ""type"": ""uint256""
        }
      ],
      ""name"": ""FlipResult"",
      ""type"": ""event""
    },
    {
      ""inputs"": [
        {
          ""internalType"": ""bool"",
          ""name"": ""guess"",
          ""type"": ""bool""
        }
      ],
      ""name"": ""flip"",
      ""outputs"": [],
      ""stateMutability"": ""payable"",
      ""type"": ""function""
    },
    {
      ""inputs"": [],
      ""name"": ""fundContract"",
      ""outputs"": [],
      ""stateMutability"": ""payable"",
      ""type"": ""function""
    },
    {
      ""inputs"": [],
      ""name"": ""getBalance"",
      ""outputs"": [
        {
          ""internalType"": ""uint256"",
          ""name"": """",
          ""type"": ""uint256""
        }
      ],
      ""stateMutability"": ""view"",
      ""type"": ""function""
    },
    {
      ""inputs"": [],
      ""name"": ""owner"",
      ""outputs"": [
        {
          ""internalType"": ""address"",
          ""name"": """",
          ""type"": ""address""
        }
      ],
      ""stateMutability"": ""view"",
      ""type"": ""function""
    }
  ]