const axios=require('axios');
exports.fetchAddress=async(cep)=>{const clean=String(cep||'').replace(/\D/g,'');if(clean.length!=8)throw new Error('CEP inválido');const {data}=await axios.get(`https://viacep.com.br/ws/${clean}/json/`);if(data?.erro)throw new Error('CEP não encontrado');return data;};
