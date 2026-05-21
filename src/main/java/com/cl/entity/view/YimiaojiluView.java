package com.cl.entity.view;

import com.cl.entity.YimiaojiluEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import org.apache.commons.beanutils.BeanUtils;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 疫苗记录
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2025-12-25 16:00:00
 */
@TableName("yimiaojilu")
public class YimiaojiluView  extends YimiaojiluEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public YimiaojiluView(){
	}
 
 	public YimiaojiluView(YimiaojiluEntity yimiaojiluEntity){
 	try {
			BeanUtils.copyProperties(this, yimiaojiluEntity);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}


}
