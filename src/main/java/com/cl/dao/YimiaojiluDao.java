package com.cl.dao;

import com.cl.entity.YimiaojiluEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.YimiaojiluView;


/**
 * 疫苗记录
 * 
 * @author 
 * @email 
 * @date 2025-12-25 16:00:00
 */
public interface YimiaojiluDao extends BaseMapper<YimiaojiluEntity> {
	
	List<YimiaojiluView> selectListView(@Param("ew") Wrapper<YimiaojiluEntity> wrapper);

	List<YimiaojiluView> selectListView(Pagination page,@Param("ew") Wrapper<YimiaojiluEntity> wrapper);
	
	YimiaojiluView selectView(@Param("ew") Wrapper<YimiaojiluEntity> wrapper);
	

}
