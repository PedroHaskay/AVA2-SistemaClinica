const mongoose=require('mongoose');
const schema=new mongoose.Schema({
  paciente:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  medicoNome:{type:String,required:true},
  dataHora:{type:Date,required:true},
  observacoes:String,
  previsaoChuva:{type:Boolean,default:false},
  criadoPor:{type:mongoose.Schema.Types.ObjectId,ref:'User'}
},{timestamps:true});
module.exports=mongoose.model('Agendamento',schema);
