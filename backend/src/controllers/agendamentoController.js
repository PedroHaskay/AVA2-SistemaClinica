const Agendamento=require('../models/Agendamento');const weatherService=require('../services/weatherService');
exports.create=async(req,res,next)=>{try{const {medicoNome,dataHora,cidade,uf,observacoes}=req.body;const pacienteId=req.user._id;const data=new Date(dataHora);if(Number.isNaN(+data))return res.status(400).json({error:'dataHora inválida'});
const inicio=new Date(data.getTime()-29*60*1000);const fim=new Date(data.getTime()+29*60*1000);
const conflito=await Agendamento.findOne({medicoNome,dataHora:{$gte:inicio,$lte:fim}});if(conflito)return res.status(409).json({error:'Horário indisponível para este médico'});
let vaiChover=false;try{if(weatherService.isRainingOnDate){vaiChover=await weatherService.isRainingOnDate(cidade,uf,data);}else if(weatherService.checkRainNow){vaiChover=await weatherService.checkRainNow(cidade,uf);} }catch{}
const ag=await Agendamento.create({paciente:pacienteId,medicoNome,dataHora:data,observacoes,previsaoChuva:!!vaiChover,criadoPor:req.user._id});
res.status(201).json({mensagem:vaiChover?'Agendamento criado. Atenção: previsão de chuva!':'Agendamento criado.',agendamento:ag});}catch(err){next(err);}};
exports.list=async(req,res,next)=>{try{let filtro={};if(req.user.role==='paciente'){filtro={paciente:req.user._id};}
const ags=await Agendamento.find(filtro).populate('paciente','nome email');res.json(ags);}catch(err){next(err);}};
