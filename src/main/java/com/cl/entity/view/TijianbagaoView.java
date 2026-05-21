package com.cl.entity.view;

import com.cl.entity.TijianbagaoEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import org.apache.commons.beanutils.BeanUtils;
import java.lang.reflect.InvocationTargetException;
import java.math.BigDecimal;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 体检报告
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2025-12-25 16:00:00
 */
@TableName("tijianbagao")
public class TijianbagaoView  extends TijianbagaoEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public TijianbagaoView(){
	}
 
 	public TijianbagaoView(TijianbagaoEntity tijianbagaoEntity){
 	try {
			BeanUtils.copyProperties(this, tijianbagaoEntity);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}


}
