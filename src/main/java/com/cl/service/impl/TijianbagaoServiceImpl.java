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


import com.cl.dao.TijianbagaoDao;
import com.cl.entity.TijianbagaoEntity;
import com.cl.service.TijianbagaoService;
import com.cl.entity.view.TijianbagaoView;

@Service("tijianbagaoService")
public class TijianbagaoServiceImpl extends ServiceImpl<TijianbagaoDao, TijianbagaoEntity> implements TijianbagaoService {
	
	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<TijianbagaoEntity> page = this.selectPage(
                new Query<TijianbagaoEntity>(params).getPage(),
                new EntityWrapper<TijianbagaoEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<TijianbagaoEntity> wrapper) {
		  Page<TijianbagaoView> page =new Query<TijianbagaoView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<TijianbagaoView> selectListView(Wrapper<TijianbagaoEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public TijianbagaoView selectView(Wrapper<TijianbagaoEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}


}
