package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.YimiaojiluDao;
import com.cl.entity.YimiaojiluEntity;
import com.cl.service.YimiaojiluService;
import com.cl.entity.view.YimiaojiluView;

@Service("yimiaojiluService")
public class YimiaojiluServiceImpl extends ServiceImpl<YimiaojiluDao, YimiaojiluEntity> implements YimiaojiluService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<YimiaojiluEntity> page = this.selectPage(
                new Query<YimiaojiluEntity>(params).getPage(),
                new EntityWrapper<YimiaojiluEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<YimiaojiluEntity> wrapper) {
		  Page<YimiaojiluView> page =new Query<YimiaojiluView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<YimiaojiluView> selectListView(Wrapper<YimiaojiluEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public YimiaojiluView selectView(Wrapper<YimiaojiluEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
